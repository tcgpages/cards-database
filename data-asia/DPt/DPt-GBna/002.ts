import { Card } from "../../../interfaces"
import Set from "../DPt-GBna"

const card: Card = {
	set: Set,
	name: { ja: "ミツハニー" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 40,
	types: ["Grass"],

	description: { ja: "うまれたときから ３びき いっしょ。 ビークインに よろこんでもらうため いつも はなのミツを あつめている。" },
	stage: "Basic",
	level: 4,

	attacks: [
		{
			name: { ja: "ひとやすみ" },
			cost: ["Grass"],
			effect: { ja: "自分のダメージカウンターを2個とる。" },
		},
		{
			name: { ja: "チクッ" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "+10" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 678445,
				tcgplayer: 608995,
			},
		},
	],
	rarity: "None",
	dexId: [415],
}

export default card
