import { Card } from "../../../interfaces"
import Set from "../XY4"

const card: Card = {
	set: Set,
	name: { ja: "クロバット" },
	illustrator: "Satoshi Shirai",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "４枚に 増えた 翼で 暗闇を 静かに 飛んでいく。 となりを 通られても 気づかない。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴルバット" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "とつぜんかみつく" },
			effect: { ja: "この特性は、このカードを手札から出して進化させたとき、1回使える。相手のポケモンを1匹選び、ダメカンを3個のせる。" },
		},
	],

	attacks: [
		{
			name: { ja: "ちょくげきひこう" },
			cost: ["Colorless"],
			effect: { ja: "相手のポケモンを1匹選び、30ダメージ。［ベンチは弱点・抵抗力の計算をしない。］" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563990,
				tcgplayer: 603554,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 563990 },
		},
	],
	rarity: "Uncommon",
	dexId: [169],
}

export default card
