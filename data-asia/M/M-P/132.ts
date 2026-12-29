import { Card } from "../../../interfaces";
import Set from "../M-P";

const card: Card = {
	set: Set,
	name: {
		ja: "ピカチュウex",
	},

	illustrator: "YOSHIROTTEN",
	category: "Pokemon",
	hp: 190,
	types: ["Lightning"],

	stage: "Basic",

	attacks: [
		{
			name: { ja: "ビリビリフィーバー" },
			effect: { ja: "自分の手札から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。" },
			cost: ["Lightning"],
		},
		{
			name: { ja: "かみなり" },
			effect: { ja: "このポケモンにも30ダメージ。" },
			damage: 200,
			cost: ["Lightning", "Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "x2" }],
	resistances: [],

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 894853,
			},
		},
	],

	retreat: 1,
	regulationMark: "J",
	rarity: "Promo",
	dexId: [25],

	suffix: "EX",
};

export default card;
