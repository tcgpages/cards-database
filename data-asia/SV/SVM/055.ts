import { Card } from "../../../interfaces"
import Set from "../SVM"

const card: Card = {
	set: Set,
	name: { ja: "ダダリン" },
	illustrator: "Sanosuke Sakuma",
	category: "Pokemon",
	hp: 130,
	types: ["Psychic"],

	description: { ja: "海底を 漂う 藻屑が  沈没船の 部品を 取りこんで  ゴーストポケモンに 生まれ変わった。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "しばりつける" },
			damage: 60,
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンは、にげられない。" },
		},
		{
			name: { ja: "アンカースマッシュ" },
			damage: 130,
			cost: ["Psychic", "Psychic", "Colorless", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 3,

	variants: [
		{
			type: "normal",
			thirdParty: {
				cardmarket: 801298,
				tcgplayer: 630209,
			},
		},
	],
	regulationMark: "H",
	rarity: "None",
	dexId: [781],
}

export default card
