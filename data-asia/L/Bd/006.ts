import { Card } from "../../../interfaces"
import Set from "../Bd"

const card: Card = {
	set: Set,
	name: { ja: "チェリム" },
	illustrator: "match",
	category: "Pokemon",
	hp: 80,
	types: ["Grass"],

	description: { ja: "つぼみが たいようの ひかりを あびて はなびらを ひろげると かっぱつに うごく ように なる。" },
	stage: "Stage1",
	evolveFrom: { ja: "チェリンボ" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "サニーヒール" },
			effect: { ja: "自分の番に1回使える。自分のバトルポケモンのHPを「10」回復する。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "タネばくだん" },
			damage: 30,
			cost: ["Grass"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669880,
				tcgplayer: 609455,
			},
		},
	],
	rarity: "None",
	dexId: [421],
}

export default card
