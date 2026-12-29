import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ウッウ" },
	illustrator: "Tomomi Ozaki",
	category: "Pokemon",
	hp: 110,
	types: ["Colorless"],

	description: { ja: "物覚えは 悪すぎだが 脳に 使う エネルギーを ぎりぎりにして そのぶんを 戦いに 回すのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "れんぞくスピット" },
			damage: "50×",
			cost: ["Colorless", "Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×50ダメージ。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801362,
				tcgplayer: 630273,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [845],
}

export default card
