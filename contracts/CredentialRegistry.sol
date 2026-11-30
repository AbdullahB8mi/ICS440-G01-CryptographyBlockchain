// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract CredentialRegistry {
    enum Status { Active, Revoked }

    // An issueTimestamp of 0 means no credential exists for that ID.
    struct Credential {
        bytes32 credentialHash;
        uint256 issueTimestamp;
        address issuer;
        address holder;
        Status status;
    }

    address public institution;
    string public institutionName;

    mapping(string => Credential) private credentials;

    event CredentialIssued(
        string credentialID,
        bytes32 credentialHash,
        address indexed issuer,
        address indexed holder,
        uint256 issueTimestamp
    );

    event CredentialRevoked(string credentialID, address indexed issuer);

    modifier onlyInstitution() {
        require(msg.sender == institution, "Caller is not the institution");
        _;
    }

    constructor(string memory name) {
        institution = msg.sender;
        institutionName = name;
    }

    function issueCredential(
        string calldata credentialID,
        bytes32 credentialHash,
        address holderAddress
    ) external onlyInstitution {
        require(credentials[credentialID].issueTimestamp == 0, "Credential ID already exists");

        credentials[credentialID] = Credential({
            credentialHash: credentialHash,
            issueTimestamp: block.timestamp,
            issuer: msg.sender,
            holder: holderAddress,
            status: Status.Active
        });

        emit CredentialIssued(credentialID, credentialHash, msg.sender, holderAddress, block.timestamp);
    }

    function revokeCredential(string calldata credentialID) external onlyInstitution {
        require(credentials[credentialID].issueTimestamp != 0, "Unknown credential ID");

        credentials[credentialID].status = Status.Revoked;

        emit CredentialRevoked(credentialID, msg.sender);
    }

    function verifyCredential(string calldata credentialID, bytes32 presentedHash)
        external
        view
        returns (bool exists, bool isValid, bool hashMatches)
    {
        Credential storage credential = credentials[credentialID];

        exists = credential.issueTimestamp != 0;
        isValid = exists && credential.status == Status.Active;
        hashMatches = exists && credential.credentialHash == presentedHash;
    }

    function getCredentialDetails(string calldata credentialID)
        external
        view
        returns (uint256 issueTimestamp, address issuer, Status status)
    {
        Credential storage credential = credentials[credentialID];
        require(credential.issueTimestamp != 0, "Unknown credential ID");

        return (credential.issueTimestamp, credential.issuer, credential.status);
    }
}
