import { Card } from "../../../interfaces"
import Set from "../DP6"

const card: Card = {
	set: Set,
	name: { ja: "レジギガスLV.X" },
	illustrator: "Shizurow",
	category: "Pokemon",
	hp: 150,
	types: ["Colorless"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "レジギガス" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "サクリファイス" },
			effect: {
				ja: "自分の番に1回使える。自分のポケモン1匹をきぜつさせる。その後、自分のトラッシュの基本エネルギーを2枚まで選び、このポケモンにつけ、このポケモンのダメージカウンターを8個とる。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ギガブラスター" },
			damage: 100,
			cost: ["Water", "Fighting", "Metal", "Colorless"],
			effect: { ja: "相手の山札のカードを上から1枚トラッシュ。相手の手札から、オモテを見ないでカードを1枚選び、トラッシュ。次の自分の番、自分は「ギガブラスター」を使えない。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 4,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 690639,
				tcgplayer: 608208,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 690639 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [486],
}

export default card
