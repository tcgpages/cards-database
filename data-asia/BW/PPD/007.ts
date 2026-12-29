import { Card } from "../../../interfaces"
import Set from "../PPD"

const card: Card = {
	set: Set,
	name: { ja: "ギギアル" },
	illustrator: "Akira Komayama",
	category: "Pokemon",
	hp: 80,
	types: ["Metal"],

	description: { ja: "ちびギアと でかギアに わかれた。  攻撃のため 飛ばした ちびギアが  戻ってこないと 死んでしまう。" },
	stage: "Stage1",
	evolveFrom: { ja: "ギアル" },

	attacks: [
		{
			name: { ja: "はさむ" },
			damage: 20,
			cost: ["Metal"],
		},
		{
			name: { ja: "ギアスマッシュ" },
			damage: "30+",
			cost: ["Metal", "Colorless", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×20ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 604930,
				cardmarket: 568178,
			},
		},
	],
	rarity: "None",
	dexId: [600],
}

export default card
