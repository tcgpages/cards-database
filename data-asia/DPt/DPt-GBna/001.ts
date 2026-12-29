import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "ナエトル" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 60,
	types: ["Grass"],

	description: { ja: "つちで できた せなかの こうらを さわって ほどよく しめっていたなら その ナエトルは とても げんきだ。" },
	stage: "Basic",
	level: 8,

	attacks: [
		{
			name: { ja: "こうらアタック" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ふみつけ" },
			damage: "20+",
			cost: ["Grass", "Colorless", "Colorless"],
			effect: { ja: "コインを1回投げオモテなら、10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 678444,
				tcgplayer: 609001,
			},
		},
	],
	rarity: "None",
	dexId: [387],
}

export default card
