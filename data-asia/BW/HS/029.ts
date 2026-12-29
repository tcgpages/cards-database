import { Card } from "../../../interfaces"
import Set from "../HS"

const card: Card = {
	set: Set,
	name: { ja: "チラーミィ" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Colorless"],

	description: { ja: "きれい好きな 性格の ポケモン。 しっぽを ほうき代わりに いつも 住処の ほこりを 払っている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "とっておき" },
			damage: 30,
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [{ type: "normal" }],
	rarity: "None",
	dexId: [572],
}

export default card
