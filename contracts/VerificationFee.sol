// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

// Bonus extension (ii): verification fee with an on-chain receipt.
// Deployed next to the existing CredentialRegistry, which is not changed or redeployed.
// Constructor arguments: the CredentialRegistry address and the fee in wei.

interface ICredentialRegistry {
    function institution() external view returns (address);
    function verifyCredential(string calldata credentialID, bytes32 presentedHash)
        external
        view
        returns (bool exists, bool isValid, bool hashMatches);
}

contract VerificationFee {
    ICredentialRegistry public immutable registry;
    uint256 public fee;
    uint256 public totalRequests;
    mapping(address => uint256) public requestsBy;

    // The receipt: who paid, for which credential, and what the registry answered.
    event VerificationRequested(
        uint256 indexed requestId,
        address indexed verifier,
        string credentialID,
        bytes32 presentedHash,
        bool exists,
        bool isValid,
        bool hashMatches,
        uint256 feePaid
    );
    event FeeChanged(uint256 oldFee, uint256 newFee);
    event FeesWithdrawn(address indexed to, uint256 amount);

    // The institution is read from the registry, so both contracts always agree on it.
    modifier onlyInstitution() {
        require(msg.sender == registry.institution(), "Caller is not the institution");
        _;
    }

    constructor(address registryAddress, uint256 initialFee) {
        require(registryAddress.code.length > 0, "Registry is not a contract");
        registry = ICredentialRegistry(registryAddress);
        fee = initialFee;
    }

    // Anyone can pay the fee to get a verification recorded on-chain.
    function requestVerification(string calldata credentialID, bytes32 presentedHash)
        external
        payable
        returns (bool exists, bool isValid, bool hashMatches)
    {
        require(msg.value == fee, "Send exactly the verification fee");
        (exists, isValid, hashMatches) = registry.verifyCredential(credentialID, presentedHash);

        totalRequests += 1;
        requestsBy[msg.sender] += 1;

        emit VerificationRequested(
            totalRequests, msg.sender, credentialID, presentedHash, exists, isValid, hashMatches, msg.value
        );
    }

    function setFee(uint256 newFee) external onlyInstitution {
        emit FeeChanged(fee, newFee);
        fee = newFee;
    }

    // Fees stay in this contract until the institution withdraws them (pull payment).
    function withdrawFees() external onlyInstitution {
        uint256 amount = address(this).balance;
        require(amount > 0, "No fees to withdraw");
        emit FeesWithdrawn(msg.sender, amount);
        (bool sent, ) = payable(msg.sender).call{value: amount}("");
        require(sent, "Transfer failed");
    }
}
