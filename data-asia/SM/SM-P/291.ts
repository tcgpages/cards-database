import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "ピカチュウ" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "電気を ため込む 性質。 ピカチュウが 群れて 暮らす 森は 落雷が 絶えず 危険だ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "ごちそうタイム" },
			cost: ["Lightning"],
			effect: { ja: "ウラが出るまでコインを投げ、オモテの数ぶん、自分の山札を引く。" },
		},
		{
			name: { ja: "かじる" },
			damage: 20,
			cost: ["Lightning", "Colorless"],
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598368,
				cardmarket: 470014,
			},
		},
	],
	regulationMark: "C",
	rarity: "Promo",
	dexId: [25],
}

export default card
