// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

contract HashCheck {
    function instCodeCheck() public pure returns (bytes32) {
        return keccak256(abi.encodePacked("202180530202272600202362930"));
    }
}