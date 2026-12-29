import { Card } from "../../../interfaces"
import Set from "../WAK"

const card: Card = {
	set: Set,
	name: { ja: "ゴチルゼル" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 120,
	types: ["Psychic"],

	description: { ja: "星の 動きから 未来を 読む。 トレーナーの 寿命を 知った ゴチルゼルは 叫び 悲しむ。" },
	stage: "Stage2",
	evolveFrom: { ja: "ゴチミル" },

	attacks: [
		{
			name: { ja: "ひらてうち" },
			damage: 20,
			cost: ["Colorless"],
		},
		{
			name: { ja: "ダブルトリック" },
			damage: "70×",
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "コインを2回投げ、オモテの数×70ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "×2" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: { cardmarket: 567926 },
		},
	],
	rarity: "None",
	dexId: [576],
}

export default card
