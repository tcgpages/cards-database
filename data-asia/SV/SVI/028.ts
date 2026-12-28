import { Card } from "../../../interfaces"
import Set from "../SVI"

const card: Card = {
	set: Set,
	name: { ja: "ハカドッグex" },
	illustrator: "takuyoa",
	category: "Pokemon",
	hp: 260,
	types: ["Psychic"],
	stage: "Stage1",
	evolveFrom: { ja: "ボチ" },
	suffix: "EX",

	attacks: [
		{
			name: { ja: "ホラーファング" },
			damage: "100+",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ追加。" },
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 761048,
				tcgplayer: 593390,
			},
		},
		{
			type: "holo",
			thirdParty: { tcgplayer: 593390 },
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [972],
}

export default card
