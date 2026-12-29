import { Card } from "../../../interfaces"
import Set from "../BW1a"

const card: Card = {
	set: Set,
	name: { ja: "ハハコモリ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 130,
	types: ["Grass"],

	description: { ja: "小さい ポケモンを 見つけると 腕の カッターと 粘着糸で 葉っぱの 服を 縫う 習性。" },
	stage: "Stage2",
	evolveFrom: { ja: "クルマユ" },

	attacks: [
		{
			name: { ja: "こそだて" },
			cost: ["Colorless"],
			effect: { ja: "自分のポケモン1匹から進化するカードを、自分の山札から1枚選び、そのポケモンにのせて進化させる。そして山札を切る。" },
		},
		{
			name: { ja: "シザークロス" },
			damage: "30+",
			cost: ["Grass", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、50ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 569993,
				tcgplayer: 600811,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 569993,
				tcgplayer: 600811,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [542],
}

export default card
