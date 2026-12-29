import { Card } from "../../../interfaces"
import Set from "../DP2"

const card: Card = {
	set: Set,
	name: { ja: "トドグラー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Water"],

	description: { ja: "なんでも はなの うえで まわす クセを もつ。まわしながら においや かんしょくを おぼえるのだ。" },
	stage: "Stage1",
	evolveFrom: { ja: "タマザラシ" },
	level: 27,

	attacks: [
		{
			name: { ja: "アイスライダー" },
			cost: ["Water", "Water"],
			effect: { ja: "相手のポケモン1匹に、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Metal", value: "+20" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 699036,
				tcgplayer: 605877,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 699036,
				tcgplayer: 605877,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [364],
}

export default card
