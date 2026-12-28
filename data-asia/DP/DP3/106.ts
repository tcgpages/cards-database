import { Card } from "../../../interfaces"
import Set from "../DP3"

const card: Card = {
	set: Set,
	name: { ja: "ヤミラミ" },
	illustrator: "Sumiyoshi Kizuki",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "どうくつの くらやみに ひそむ。 ほうせきを たべているうちに めが ほうせきに なってしまった。" },
	stage: "Basic",
	level: 26,

	attacks: [
		{
			name: { ja: "あさる" },
			cost: ["Colorless"],
			effect: {
				ja: "自分の山札のカードを上から5枚見て、その中の「トレーナー」を好きなだけ選び、相手プレイヤーに見せてから、手札に加える。その後、残りのカードを山札にもどし、山札を切る。",
			},
		},
		{
			name: { ja: "かげうち" },
			damage: "20+",
			cost: ["Darkness", "Colorless"],
			effect: { ja: "自分と相手のサイドの枚数がちがうなら、20ダメージを追加。" },
		},
	],

	weaknesses: [],
	resistances: [{ type: "Colorless", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { cardmarket: 698889 },
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698889,
				tcgplayer: 605964,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [302],
}

export default card
