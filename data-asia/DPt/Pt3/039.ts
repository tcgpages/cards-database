import { Card } from "../../../interfaces"
import Set from "../Pt3"

const card: Card = {
	set: Set,
	name: { ja: "エレキブルFB LV.X" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 120,
	types: ["Lightning"],
	stage: "LEVEL-UP",
	evolveFrom: { ja: "エレキブルFB" },
	level: "X",

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "エネリサイクル" },
			effect: {
				ja: "自分の番に1回使えて、使ったら、自分の番は終わる。自分のトラッシュのエネルギーを3枚まで選び、自分のポケモンに好きなようにつける。このパワーは、このポケモンが特殊状態なら使えない。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "パワフルスパーク" },
			damage: "30+",
			cost: ["Lightning", "Colorless", "Colorless"],
			effect: { ja: "自分の場のエネルギーの合計×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 3,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 677584,
				tcgplayer: 607436,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 677584 },
		},
	],
	rarity: "Rare Holo LV.X",
	dexId: [466],
	suffix: "SP",
}

export default card
