import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ギギアル" },
	illustrator: "NC Empire",
	category: "Pokemon",
	hp: 90,
	types: ["Metal"],

	description: { ja: "本気の ときは でかギアの 外の 歯車と ちびギアが 合致。 回転速度が 飛躍 するのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "ギアル" },

	attacks: [
		{
			name: { ja: "えんぐん" },
			cost: ["Metal"],
			effect: { ja: "自分の山札から鋼ポケモンを1枚選び、相手に見せて、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "かいてんアタック" },
			damage: 60,
			cost: ["Metal", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568776 },
		},
	],
	regulationMark: "D",
	rarity: "Common",
	dexId: [600],
}

export default card
