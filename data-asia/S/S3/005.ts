import { Card } from "../../../interfaces"
import Set from "../S3"

const card: Card = {
	set: Set,
	name: { ja: "ヤナッキー" },
	illustrator: "Hasegawa Saki",
	category: "Pokemon",
	hp: 100,
	types: ["Grass"],

	description: { ja: "気性が 激しく トゲの ついた 尻尾を 振り回して 戦う。 頭の 葉っぱは とても 苦い。" },
	stage: "Stage1",
	evolveFrom: { ja: "ヤナップ" },

	attacks: [
		{
			name: { ja: "タネばくだん" },
			damage: 30,
			cost: ["Grass"],
		},
		{
			name: { ja: "ギガインパクト" },
			damage: 110,
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "次の自分の番、このポケモンはワザが使えない。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: { tcgplayer: 568710 },
		},
	],
	regulationMark: "D",
	rarity: "Uncommon",
	dexId: [512],
}

export default card
