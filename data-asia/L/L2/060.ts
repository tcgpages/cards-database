import { Card } from "../../../interfaces"
import Set from "../L2"

const card: Card = {
	set: Set,
	name: { ja: "トゲチック" },
	illustrator: "Atsuko Nishida",
	category: "Pokemon",
	hp: 80,
	types: ["Colorless"],

	description: { ja: "やさしいひとの そばに いないと げんきが でなくなってしまう。 はねをうごかさずに そらにうかべる。" },
	stage: "Stage1",
	evolveFrom: { ja: "トゲピー" },

	attacks: [
		{
			name: { ja: "みつけだす" },
			cost: ["Colorless"],
			effect: { ja: "自分の山札の好きなカードを1枚、手札に加える。そして山札を切る。" },
		},
		{
			name: { ja: "そらをとぶ" },
			damage: 30,
			cost: ["Colorless", "Colorless"],
			effect: { ja: "コインを1回投げウラなら、このワザは失敗。オモテなら、次の相手の番、このポケモンはワザのダメージや効果を受けない。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "normal",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669062,
				tcgplayer: 608854,
			},
		},
		{
			type: "normal",
			thirdParty: { cardmarket: 669062 },
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: {
				cardmarket: 669062,
				tcgplayer: 608935,
			},
		},
		{
			type: "reverse",
			foil: "mirror",
			thirdParty: { cardmarket: 669062 },
		},
	],
	rarity: "Uncommon",
	dexId: [176],
}

export default card
