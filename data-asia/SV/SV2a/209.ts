import { Card } from "../../../interfaces";
import Set from "../SV2a";

const card: Card = {
	set: Set,
	name: {
		ja: "ポケモンいれかえ",
	},

	illustrator: "Studio Bora Inc.",
	category: "Trainer",

	effect: {
		ja: "自分のバトルポケモンをベンチポケモンと入れ替える。",
	},

	variants: [
		{
			languages: ["ja"],
			type: "holo",
			thirdParty: {
				tcgplayer: 566551,
				cardmarket: 719662,
			},
		},
		{
			languages: ["ko", "zh-tw", "id", "th", "zh-cn"],
			type: "holo",
			thirdParty: {
				cardmarket: 719662,
			},
		},
	],

	trainerType: "Item",
	regulationMark: "G",
	rarity: "Mega Hyper Rare",
};

export default card;
