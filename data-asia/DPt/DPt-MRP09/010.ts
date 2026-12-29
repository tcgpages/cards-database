import { Card } from "../../../interfaces"
import Set from "../DPt-MRP09"

const card: Card = {
	set: Set,
	name: { ja: "ギザみみピチューM" },
	illustrator: "Takahiro Yamashita",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "ともだちパーティー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、「名前にMがつくポケモン」を好きなだけ選び、自分のベンチに出す。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { tcgplayer: 613762 },
		},
	],
	rarity: "None",
	dexId: [172],
	suffix: "SP",
}

export default card
