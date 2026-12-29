import { Card } from "../../../interfaces"
import Set from "../BKZ"

const card: Card = {
	set: Set,
	name: { ja: "リーフィア" },
	illustrator: "Ryo Ueda",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "基本的に 争わない。 細胞が 植物に 近くなり 体内で 光合成が できる。" },
	stage: "Stage1",
	evolveFrom: { ja: "イーブイ" },

	attacks: [
		{
			name: { ja: "でんこうせっか" },
			damage: "10+",
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、30ダメージを追加。" },
		},
		{
			name: { ja: "エネアシスト" },
			damage: 40,
			cost: ["Grass", "Colorless"],
			effect: { ja: "自分のトラッシュから基本エネルギーを1枚選び、ベンチポケモンにつける。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604702,
				cardmarket: 569364,
			},
		},
	],
	rarity: "None",
	dexId: [470],
}

export default card
