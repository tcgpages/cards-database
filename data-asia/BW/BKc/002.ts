import { Card } from "../../../interfaces"
import Set from "../BKc"

const card: Card = {
	set: Set,
	name: { ja: "ゾロアーク" },
	illustrator: "Shin Nagasawa",
	category: "Pokemon",
	hp: 100,
	types: ["Darkness"],

	description: { ja: "相手を 化かす ことで 群れの 安全を 守ってきた ポケモン。 仲間同士の 結束が 固い。" },
	stage: "Stage1",
	evolveFrom: { ja: "ゾロア" },

	attacks: [
		{
			name: { ja: "みだれひっかき" },
			damage: "20×",
			cost: ["Darkness"],
			effect: { ja: "コインを3回投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "ナイトバースト" },
			damage: 80,
			cost: ["Darkness", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Psychic", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 605004,
				cardmarket: 569831,
			},
		},
	],
	rarity: "None",
	dexId: [571],
}

export default card
