import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "ヘルガー四" },
	illustrator: "Masakazu Fukuda",
	category: "Pokemon",
	hp: 80,
	types: ["Darkness"],
	stage: "Basic",
	level: 52,

	attacks: [
		{
			name: { ja: "おいつめる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けた相手はにげるができない。" },
		},
		{
			name: { ja: "ほのおのキバ" },
			damage: 40,
			cost: ["Fire", "Colorless", "Colorless"],
			effect: { ja: "相手をやけどにする。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 1,

	variants: [
		{ type: "normal" },
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608783 },
		},
	],
	rarity: "None",
	dexId: [229],
	suffix: "SP",
}

export default card
