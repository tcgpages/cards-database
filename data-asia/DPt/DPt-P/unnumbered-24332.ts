import { Card } from "../../../interfaces"
import Set from "../DPt-P"

const card: Card = {
	set: Set,
	name: { ja: "ギザみみピチューM[ムービー]" },
	illustrator: "Shunsuke Takemori",
	category: "Pokemon",
	hp: 30,
	types: ["Lightning"],
	stage: "Basic",
	level: 30,

	attacks: [
		{
			name: { ja: "ともだちパーティー" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札から、「名前にM[ムービー]がつくポケモン」を好きなだけ選び、自分のベンチに出す。その後、山札を切る。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 617338 },
		},
	],
	rarity: "Promo",
	dexId: [172],
}

export default card
