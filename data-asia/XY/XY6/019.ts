import { Card } from "../../../interfaces"
import Set from "../XY6"

const card: Card = {
	set: Set,
	name: { ja: "ビリリダマ" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 60,
	types: ["Lightning"],

	description: { ja: "発電所などに 現れる。 モンスターボールと 間違えて 触って しびれる 人が 多い。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "でんじは" },
			cost: ["Lightning"],
			effect: { ja: "コインを1回投げオモテなら、相手のバトルポケモンをマヒにする。" },
		},
		{
			name: { ja: "ばくはつ" },
			damage: 60,
			cost: ["Lightning", "Colorless"],
			effect: { ja: "このポケモンにも60ダメージ。" },
		},
	],

	weaknesses: [{ type: "Fighting", value: "×2" }],
	resistances: [{ type: "Metal", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 563628,
				tcgplayer: 603885,
			},
		},
		{
			type: "normal",
			thirdParty: {
				cardmarket: 563628,
				tcgplayer: 603885,
			},
		},
	],
	rarity: "Common",
	dexId: [100],
}

export default card
