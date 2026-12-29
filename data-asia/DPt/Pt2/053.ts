import { Card } from "../../../interfaces"
import Set from "../Pt2"

const card: Card = {
	set: Set,
	name: { ja: "ルカリオGL" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 80,
	types: ["Fighting"],
	stage: "Basic",
	level: 32,

	abilities: [
		{
			type: "Poke-BODY",
			name: { ja: "けっかいのオーラ" },
			effect: { ja: "おたがいのポケモンの弱点は、すべて「×2」としてダメージ計算をおこなう。" },
		},
	],

	attacks: [
		{
			name: { ja: "あわせなげ" },
			damage: "30+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "相手のエネルギー×10ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 678133,
				tcgplayer: 607173,
			},
		},
		{
			type: "holo",
			thirdParty: { cardmarket: 678133 },
		},
	],
	rarity: "Holo Rare",
	dexId: [448],
	suffix: "SP",
}

export default card
