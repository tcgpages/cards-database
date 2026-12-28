import { Card } from "../../../interfaces"
import Set from "../Bd"

const card: Card = {
	set: Set,
	name: { ja: "ナエトル" },
	illustrator: "match",
	category: "Pokemon",
	hp: 50,
	types: ["Grass"],

	description: { ja: "たいようの ひかりを あびて ぜんしんで こうごうせいを する。 こうらは つちが かたくなったもの。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "やどりぎのタネ" },
			damage: 10,
			cost: ["Grass"],
			effect: { ja: "相手のバトルポケモンにダメージを与えたら、このポケモンのHPを「10」回復する。" },
		},
		{
			name: { ja: "ぶつかる" },
			damage: 20,
			cost: ["Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 669876,
				tcgplayer: 609457,
			},
		},
	],
	rarity: "None",
	dexId: [387],
}

export default card
