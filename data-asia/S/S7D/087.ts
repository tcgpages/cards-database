import { Card } from "../../../interfaces";
import Set from "../S7D";

const card: Card = {
	set: Set,
	name: {
		ja: "クレセリア",
	},

	illustrator: "Toyste Beach",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	stage: "Basic",

	attacks: [
		{
			cost: ["Psychic"],
			name: { ja: "クレセントグロウ" },
			effect: {
				ja: "自分の山札から[超]エネルギーを1枚選び、自分のポケモンにつける。そして山札を切る。後攻プレイヤーの最初の番なら、つけられる枚数は3枚までになり、自分のポケモン1匹につける。",
			},
		},
		{
			cost: ["Psychic", "Psychic"],
			name: { ja: "フォトンレーザー" },
			effect: { ja: "自分の場にエネルギーが5個以上あるなら、90ダメージ追加。" },
			damage: "30+",
		},
	],

	weaknesses: [{ type: "Darkness", value: "x2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 572069,
				tcgplayer: 569410,
			},
		},
	],

	retreat: 1,
	regulationMark: "E",
	rarity: "Secret Rare",
	dexId: [488],
};

export default card;
