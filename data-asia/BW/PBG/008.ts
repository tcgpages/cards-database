import { Card } from "../../../interfaces"
import Set from "../PBG"

const card: Card = {
	set: Set,
	name: { ja: "モノズ" },
	illustrator: "Naoki Saito",
	category: "Pokemon",
	hp: 60,
	types: ["Darkness"],

	description: { ja: "周りの 様子が わからないので 手当り次第に ぶつかっては 動くものに かみつき 食べまくる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "たたきつける" },
			damage: "20×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567982 },
		},
	],
	rarity: "None",
	dexId: [633],
}

export default card
