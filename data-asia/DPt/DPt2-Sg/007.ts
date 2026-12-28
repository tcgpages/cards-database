import { Card } from "../../../interfaces"
import Set from "../DPt2-Sg"

const card: Card = {
	set: Set,
	name: { ja: "カバルドン四" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 90,
	types: ["Fighting"],
	stage: "Basic",
	level: 52,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "すなのよろい" },
			effect: { ja: "このポケモンに闘エネルギーがついているなら、このポケモンが受けるワザのダメージは、「-10」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "かんでつぶす" },
			damage: "30+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテ×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Lightning", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 608780 },
		},
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: { tcgplayer: 608780 },
		},
	],
	rarity: "None",
	dexId: [450],
	suffix: "SP",
}

export default card
