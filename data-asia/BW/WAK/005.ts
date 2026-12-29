import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ビリジオン" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Grass"],

	description: { ja: "すばやい 身のこなしで 相手を ほんろうして ポケモンを 守ると 伝説で 伝えられている。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "にどげり" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "メガドレイン" },
			damage: 50,
			cost: ["Grass", "Grass", "Colorless"],
			effect: { ja: "このポケモンのHPを「20」回復する。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Water", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 567907 },
		},
	],
	rarity: "None",
	dexId: [640],
}

export default card
