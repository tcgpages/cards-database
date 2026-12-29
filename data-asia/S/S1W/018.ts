import { Card } from "../../../interfaces"
import Set from "../S1W"

const card: Card = {
	set: Set,
	name: { ja: "ジメレオン" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "手のひらから 出る 水分を 丸めて つくった 水の 玉を 使い 頭脳戦を 繰り広げる。" },
	stage: "Stage1",
	evolveFrom: { ja: "メッソン" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "うらこうさく" },
			effect: { ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札からトレーナーズを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
	],

	attacks: [
		{
			name: { ja: "みずきり" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568531 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [817],
}

export default card
