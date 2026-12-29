import { Card } from "../../../interfaces";
import Set from "../S8";

const card: Card = {
	set: Set,
	name: {
		ja: "モココ",
	},

	illustrator: "Studio Bora Inc.",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	stage: "Stage1",

	abilities: [
		{
			type: "Ability",
			name: { ja: "エレキダイナモ" },
			effect: { ja: "自分の番に1回使える。自分のトラッシュから[雷]エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
	],

	attacks: [
		{
			cost: ["Lightning", "Lightning", "Colorless"],
			name: { ja: "エレキボール" },
			damage: 50,
		},
	],

	weaknesses: [{ type: "Fighting", value: "x2" }],
	resistances: [],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 576203,
				tcgplayer: 569626,
			},
		},
	],

	evolveFrom: {
		ja: "メリープ",
	},

	retreat: 2,
	regulationMark: "E",
	rarity: "Secret Rare",
	dexId: [180],
};

export default card;
