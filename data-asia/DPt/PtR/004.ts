import { Card } from "../../../interfaces"
import Set from "../PtR"

const card: Card = {
	set: Set,
	name: { ja: "カラナクシ ひがしのうみ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "みずべに せいそくする。 せいそくちの かんきょうに あわせて からだの かたちが へんかした。" },
	stage: "Basic",
	level: 19,

	attacks: [
		{
			name: { ja: "なみのり" },
			damage: 10,
			cost: ["Colorless"],
		},
		{
			name: { ja: "だくりゅう" },
			damage: 20,
			cost: ["Water", "Colorless"],
			effect: { ja: "相手のベンチポケモン1匹にも、10ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "+10" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 676420,
				tcgplayer: 607922,
			},
		},
	],
	rarity: "None",
	dexId: [422],
}

export default card
