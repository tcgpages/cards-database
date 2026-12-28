import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "モジャンボ" },
	illustrator: "Midori Harada",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "腕を 食べられても へっちゃら。 再生能力が 高いので あっ というまに 元通りになる。" },
	stage: "Stage1",
	evolveFrom: { ja: "モンジャラ" },

	attacks: [
		{
			name: { ja: "メガドレイン" },
			damage: 20,
			cost: ["Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
		{
			name: { ja: "つるのムチ" },
			damage: 60,
			cost: ["Grass", "Colorless", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 4,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567904 },
		},
	],
	rarity: "None",
	dexId: [465],
}

export default card
