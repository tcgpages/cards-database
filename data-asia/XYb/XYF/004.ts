import { Card } from "../../../interfaces"
import Set from "../XYF"

const card: Card = {
	set: Set,
	name: { ja: "シェルダー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 60,
	types: ["Water"],

	description: { ja: "殻で 挟みこむのは やわらかい 中身を さらけ出すので 一か八かの 手段なのだ。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "からではさむ" },
			damage: 30,
			cost: ["Water", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、相手のバトルポケモンをマヒにする。" },
		},
	],

	weaknesses: [{ type: "Grass", value: "×2" }],
	resistances: [],

	retreat: 1,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563240,
				tcgplayer: 605373,
			},
		},
	],
	rarity: "None",
	dexId: [90],
}

export default card
