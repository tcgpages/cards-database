import { Card } from "../../../interfaces"
import Set from "../S8a-P"

const card: Card = {
	set: Set,
	name: { ja: "MレックウザEX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 220,
	types: ["Colorless"],
	stage: "MEGA",
	evolveFrom: { ja: "レックウザEX" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "エメラルドブレイク" },
			damage: "30×",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分のベンチポケモンの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["25th-celebration"],
			thirdParty: { tcgplayer: 594641 },
		},
	],
	rarity: "Classic Collection",
	dexId: [384],

	abilities: [
		{
			type: "Ancient Trait",
			name: { ja: "Δ進化" },
			effect: { ja: "このポケモンは、最初の自分の番や出したばかりのポケモンでも、手札から進化させてよい。" },
		},
	],
}

export default card
