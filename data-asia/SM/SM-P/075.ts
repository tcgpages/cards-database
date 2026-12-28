import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "サトシのピカチュウ" },
	illustrator: "2017 Pikachu Project",
	category: "Pokemon",
	hp: 70,
	types: ["Lightning"],

	description: { ja: "パートナーである トレーナーの 帽子を かぶった ちょっと 珍しい ピカチュウの 姿。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "アイアンテール" },
			damage: "20×",
			cost: ["Colorless"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数×20ダメージ。" },
		},
		{
			name: { ja: "エレキボール" },
			damage: 50,
			cost: ["Lightning", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				tcgplayer: 598152,
				cardmarket: 468749,
			},
		},
	],
	regulationMark: "A",
	rarity: "Promo",
	dexId: [25],
}

export default card
