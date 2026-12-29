import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ププリン" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "上手くなりたくて ずっと 歌の 練習を している。 寝ているときも 夢の 中で 歌っているよ。" },
	stage: "Basic",

	abilities: [
		{
			type: "Ability",
			name: { ja: "すやすやボイス" },
			effect: { ja: "自分の番に1回使えて、使ったなら、自分の番は終わる。コインを1回投げオモテなら、相手のバトルポケモンをねむりにする。" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598435,
				cardmarket: 471424,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [174],
}

export default card
