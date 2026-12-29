import { Card } from "../../../interfaces"
import Set from "../S3a"

const card: Card = {
	set: Set,
	name: { ja: "ケララッパ" },
	illustrator: "tetsuya koizumi",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "食べた きのみのタネを 口から 発射。 タネは大地に 散らばり 新たな 草木が 生まれるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ツツケラ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "とつげきラッパ" },
			effect: {
				ja: "自分の番に、このカードを手札から出して進化させたとき、1回使える。自分の山札を上から3枚見て、その中から基本エネルギーを好きなだけ選び、自分のポケモンに好きなようにつける。残りのカードは山札にもどして切る。",
			},
		},
	],

	attacks: [
		{
			name: { ja: "ドリルくちばし" },
			damage: 50,
			cost: ["Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 571983 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [732],
}

export default card
