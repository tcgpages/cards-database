import { Card } from "../../../interfaces"
import Set from "../DP4b"

const card: Card = {
	set: Set,
	name: { ja: "マッスグマ" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "じそく１００キロで えものに おそいかかるが まっすぐにしか はしれないので しっぱいも おおい。" },
	stage: "Stage1",
	evolveFrom: { ja: "ジグザグマ" },
	level: 24,

	attacks: [
		{
			name: { ja: "すりかえ" },
			cost: [],
			effect: {
				ja: "相手のポケモンについている「ポケモンのどうぐ」を1枚、相手の別のポケモンにつけ替える。（すでに「ポケモンのどうぐ」がついているポケモンには、つけ替えられない。また、どちらかのポケモンが、ワザの効果を受けない状態なら、このワザは失敗。）",
			},
		},
		{
			name: { ja: "かけぬける" },
			damage: 30,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [],

	retreat: 0,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 698645,
				tcgplayer: 606853,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 698645,
				tcgplayer: 606853,
			},
		},
	],
	rarity: "Uncommon",
	dexId: [264],
}

export default card
