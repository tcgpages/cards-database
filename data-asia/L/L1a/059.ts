import { Card } from "../../../interfaces"
import Set from "../L1a"

const card: Card = {
	set: Set,
	name: { ja: "ヨルノズク" },
	illustrator: "Suwama Chiaki",
	category: "Pokemon",
	hp: 90,
	types: ["Colorless"],

	description: { ja: "りょうめは とくしゅな つくり。 わずかな ひかりを あつめては くらやみでも まわりを みわける。" },
	stage: "Stage1",
	evolveFrom: { ja: "ホーホー" },

	abilities: [
		{
			type: "Poke-POWER",
			name: { ja: "よるのめ" },
			effect: { ja: "自分の番に1回使える。自分の山札からカードを1枚引く。このパワーは、このポケモンが特殊状態なら使えない。" },
		},
	],

	attacks: [
		{
			name: { ja: "じんつうりき" },
			damage: "40+",
			cost: ["Colorless", "Colorless", "Colorless"],
			effect: { ja: "自分の手札と相手の手札が同じ枚数なら、40ダメージを追加。" },
		},
	],

	weaknesses: [{ type: "Lightning", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-20" }],

	retreat: 1,

	variants: [
		{
			type: "holo",
			stamp: ["1st-edition"],
			thirdParty: {
				cardmarket: 669973,
				tcgplayer: 608061,
			},
		},
		{
			type: "reverse",
			stamp: ["1st-edition"],
			foil: "mirror",
			thirdParty: { cardmarket: 669973 },
		},
	],
	rarity: "Holo Rare",
	dexId: [164],
}

export default card
