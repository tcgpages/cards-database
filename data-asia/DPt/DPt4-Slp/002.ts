import { Card } from "../../../interfaces"
import Set from "../DPt4-Slp"

const card: Card = {
	set: Set,
	name: { ja: "ライボルト" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 90,
	types: ["Lightning"],

	description: { ja: "たてがみから ほうでんしている。 ずじょうに かみなりぐもを つくり いなずまを おとして こうげきする。" },
	stage: "Stage1",
	evolveFrom: { ja: "ラクライ" },
	level: 44,

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ヘッドボルト" },
			damage: 60,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "+20" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 0,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 675966 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 675966,
				tcgplayer: 609404,
			},
		},
	],
	rarity: "None",
	dexId: [310],
}

export default card
