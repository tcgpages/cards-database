import { Card } from "../../../interfaces"
import Set from "../SM-P"

const card: Card = {
	set: Set,
	name: { ja: "バリヤードGX" },
	illustrator: "5ban Graphics",
	category: "Pokemon",
	hp: 150,
	types: ["Psychic"],
	stage: "Basic",
	suffix: "GX",

	abilities: [
		{
			type: "Ability",
			name: { ja: "インパールバリア" },
			effect: { ja: "このポケモンは、相手のポケモンから「10・30・50・70・90・110・130・150・170・190・210・230・250」のワザのダメージを受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ブレイクダウン" },
			cost: ["Psychic", "Colorless"],
			effect: { ja: "相手の手札の枚数ぶんのダメカンを、相手のバトルポケモンにのせる。" },
		},
		{
			name: { ja: "ライフトリックGX" },
			cost: ["Colorless"],
			effect: { ja: "このポケモンのHPを、すべて回復する。［対戦中、自分はGXワザを1回しか使えない。］" },
		},
	],

	weaknesses: [],
	resistances: [],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				tcgplayer: 598308,
				cardmarket: 469739,
			},
		},
	],
	regulationMark: "B",
	rarity: "Promo",
	dexId: [122],
}

export default card
