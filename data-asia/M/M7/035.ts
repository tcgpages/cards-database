import { Card } from "../../../interfaces"
import Set from "../M7"

const card: Card = {
	set: Set,
	name: { ja: "テブリム" },
	illustrator: "Tomowaka",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "強い 感情を 発するものを 見つけしだい おさげで 叩きのめし 意識を 奪って 黙らせる。" },
	stage: "Stage1",
	evolveFrom: { ja: "ミブリム" },

	attacks: [
		{
			name: { ja: "にどビンタ" },
			damage: "30×",
			cost: ["Psychic"],
			effect: { ja: "コインを2回投げ、オモテの数×30ダメージ。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 735200 },
		},
	],
	regulationMark: "J",
	rarity: "Common",
	dexId: [857],
}

export default card
