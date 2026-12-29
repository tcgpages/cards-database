import { Card } from "../../../interfaces"
import Set from "../HXY"

const card: Card = {
	set: Set,
	name: { ja: "カモネギ" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Colorless"],

	description: { ja: "持っている 茎は 大切な 武器でもあり 刀を 振るように いろんな ものを 切ることができる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "きりさく" },
			damage: 30,
			cost: ["Colorless"],
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 564578,
				tcgplayer: 606191,
			},
		},
	],
	rarity: "None",
	dexId: [83],
}

export default card
