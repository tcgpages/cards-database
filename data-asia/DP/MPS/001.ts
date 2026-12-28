import { Card } from "../../../interfaces"
import Set from "../MPS"

const card: Card = {
	set: Set,
	name: { ja: "逆襲のミュウツー" },
	illustrator: "Kouki Saitou",
	category: "Pokemon",
	hp: 90,
	types: ["Psychic"],

	description: { ja: "ひとのてによって つくられた。 にんげんをにくみ せかいをせいふくすることによって ふくしゅうを くわだてる。" },
	stage: "Basic",

	attacks: [
		{
			name: { ja: "バリアー" },
			cost: ["Psychic"],
			effect: { ja: "コインを1回投げオモテなら、次の相手の番、自分はワザによるダメージや効果を受けない。" },
		},
		{
			name: { ja: "サイコウェーブ" },
			damage: "20×",
			cost: ["Psychic", "Colorless", "Colorless"],
			effect: { ja: "相手のエネルギー×20ダメージ。" },
		},
	],

	weaknesses: [{ type: "Psychic", value: "+30" }],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 566541,
				tcgplayer: 613775,
			},
		},
	],
	rarity: "None",
	dexId: [150],
}

export default card
