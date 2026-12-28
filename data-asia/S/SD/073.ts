import { Card } from "../../../interfaces"
import Set from "../SD"

const card: Card = {
	set: Set,
	name: { ja: "ジュラルドンV" },
	illustrator: "aky CG Works",
	category: "Pokemon",
	hp: 220,
	types: ["Metal"],
	stage: "Basic",
	suffix: "V",

	abilities: [
		{
			type: "Ability",
			name: { ja: "ハードコート" },
			effect: { ja: "このポケモンが受けるワザのダメージは「-30」される。" },
		},
	],

	attacks: [
		{
			name: { ja: "ガトリングスラッグ" },
			damage: "10+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "このポケモンについている鋼エネルギーの数×40ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 482059,
				tcgplayer: 594980,
			},
		},
	],
	regulationMark: "D",
	rarity: "None",
	dexId: [884],
}

export default card
