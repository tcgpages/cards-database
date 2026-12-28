import { Card } from "../../../interfaces"
import Set from "../Pt4"

const card: Card = {
	set: Set,
	name: { ja: "アルセウス" },
	illustrator: "Mitsuhiro Arita",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "なにも ない ばしょに あった タマゴのなかから すがたを あらわし せかいを うみだしたと されている。" },
	stage: "Basic",
	level: 100,

	attacks: [
		{
			name: { ja: "はもんのうねり" },
			cost: [],
			effect: {
				ja: "自分の場に「アルセウス」が6匹いて、それらがそれぞれちがうタイプなら、自分の山札の基本エネルギーを6枚まで選び、自分のポケモンそれぞれに1枚ずつつける。その後、山札を切る。",
			},
		},
		{
			name: { ja: "てんのやり" },
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のポケモン1匹に、80ダメージ。自分のエネルギーをすべてはがしてロストゾーンにおく。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 676226,
				tcgplayer: 607649,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 676226 },
		},
	],
	rarity: "Holo Rare",
	dexId: [493],
}

export default card
