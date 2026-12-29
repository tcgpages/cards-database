import { Card } from "../../../interfaces"
import Set from "../SF"

const card: Card = {
	set: Set,
	name: { ja: "モスノウ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Water"],

	description: { ja: "野山を 荒らすものには 容赦 しない。 冷たいはねで 飛びまわり 吹雪を 起こして 懲らしめる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ユキハミ" },

	abilities: [
		{
			type: "Ability",
			name: { ja: "ひょうせつのまい" },
			effect: { ja: "自分の番に何回でも使える。自分の手札から水エネルギーを1枚選び、ベンチの水ポケモンにつける。" },
		},
	],

	attacks: [
		{
			name: { ja: "オーロラビーム" },
			damage: 30,
			cost: ["Water", "Colorless"],
		},
	],

	weaknesses: [{ type: "Metal", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 533932,
				tcgplayer: 596131,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [873],
}

export default card
