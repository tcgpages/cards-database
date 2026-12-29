import { Card } from "../../../interfaces"
import { localized as localSets } from "../SP5"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ミュウツーV-UNION" },
	illustrator: "AKIRA EGAWA",
	category: "Pokemon",
	hp: 310,
	types: ["Psychic"],
	stage: "V-UNION",

	abilities: [
		{
			type: "Ability",
			name: { ja: "フォトンバリア" },
			effect: { ja: "このポケモンは、相手のポケモンが使うワザの効果を受けない。" },
		},
	],

	attacks: [
		{
			name: { ja: "ユニオンゲイン" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから超エネルギーを2枚まで選び、このポケモンにつける。" },
		},
		{
			name: { ja: "ちょうさいせい" },
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "このポケモンのHPを「200」回復する。" },
		},
		{
			name: { ja: "サイコプロージョン" },
			cost: ["Psychic", "Psychic", "Colorless"],
			effect: { ja: "ダメカン16個を、相手のポケモンに好きなようにのせる。" },
		},
		{
			name: { ja: "ファイナルバーン" },
			damage: 300,
			cost: ["Psychic", "Psychic", "Psychic", "Colorless"],
		},
	],

	weaknesses: [{ type: "Darkness", value: "×2" }],
	resistances: [{ type: "Fighting", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: { cardmarket: 574453 },
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [150],
}

export default card
