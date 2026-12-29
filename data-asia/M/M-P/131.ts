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
			name: { ja: "ピカピカパレード" },
			effect: { ja: "自分の山札からたねポケモンを好きなだけ選び、ベンチに出す。そして山札を切る。" },
			cost: ["Colorless"],
		},
		{
			name: { ja: "１０まんボルト" },
			effect: { ja: "このポケモンについているエネルギーを、すべてトラッシュする。" },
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
				cardmarket: 894851,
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
