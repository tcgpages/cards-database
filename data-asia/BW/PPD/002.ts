import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "ドガース" },
	illustrator: "Kagemaru Himeno",
	category: "Pokemon",
	hp: 70,
	types: ["Psychic"],

	description: { ja: "薄い バルーン状の 体に  猛毒の ガスが 詰まっているので  ときどき 大爆発を 起こす。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たいあたり" },
			damage: 10,
			cost: ["Psychic"],
		},
		{
			name: { ja: "ダブルスピン" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 568170 },
		},
	],
	rarity: "None",
	dexId: [109],
}

export default card
