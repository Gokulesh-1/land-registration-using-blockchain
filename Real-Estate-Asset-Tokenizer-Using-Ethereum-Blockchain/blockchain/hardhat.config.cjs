require("@nomicfoundation/hardhat-toolbox");

/** @type import('hardhat/config').HardhatUserConfig */
module.exports = {
  solidity: "0.8.20",
  networks: {
    ganache: {
      url: "HTTP://127.0.0.1:7545",
      accounts: [
        "0x9909f86adc7b394f7e452b92ae76614b577253210b72fcd7511983b92de5d9de",
      ],
    },
  },
};
