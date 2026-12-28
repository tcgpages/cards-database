import { Card } from "../../../interfaces"
import Set from "../XY-P"

const card: Card = {
	set: Set,
	name: { ja: "ホウオウ" },
	illustrator: "You Iribi",
	category: "Pokemon",
	hp: 120,
	types: ["Fire"],

	description: { ja: "心正しき トレーナーの 前に 七色の 翼を 光らせながら 姿を 現すと 伝えられる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "もえあがる" },
			cost: ["Colorless"],
			effect: { ja: "コインを1回投げオモテなら、自分の山札から炎エネルギーを2枚まで選び、このポケモンにつける。そして山札を切る。" },
		},
		{
			name: { ja: "ほのおのつばさ" },
			damage: 100,
			cost: ["Fire", "Fire", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Water", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			foil: "mirror",
			thirdParty: {
				tcgplayer: 602128,
				cardmarket: 553833,
			},
		},
	],
	rarity: "Promo",
	dexId: [250],
}

export default card
