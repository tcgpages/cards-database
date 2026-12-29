import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "ブーバーンLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 130,
	types: ["Fire"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "ブーバーン" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "しゃくねつはどう" },
			effect: {
				ja: "このポケモンがバトル場にいるなら、自分の番に1回使える。相手のバトルポケモン1匹をやけどにする。ポケモンチェックのとき、このやけどでのせるダメージカウンターの数は3個になる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "フレイムブラスター" },
			cost: ["Fire", "Fire", "Fire", "Fire"],
			effect: { ja: "自分の炎エネルギーを2枚トラッシュし、相手のポケモン1匹に、100ダメージ。次の自分の番、自分は「フレイムブラスター」を使えない。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 699020 },
		},
		{
			type: "holo",
			thirdParty: {
				cardmarket: 699020,
				tcgplayer: 605840,
			},
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [467],
}

export default card
