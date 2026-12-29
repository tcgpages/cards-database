import { Card } from "../../../interfaces"
import { localized as localSets } from "../SP5"

const card: Card = {
	set: localSets.ja,
	name: { ja: "ザシアンV-UNION" },
	illustrator: "PLANETA Tsuji",
	category: "Pokemon",
	hp: 320,
	types: ["Metal"],
	stage: "V-UNION",

	attacks: [
		{
			name: { ja: "ユニオンゲイン" },
			cost: ["Colorless"],
			effect: { ja: "自分のトラッシュから鋼エネルギーを2枚まで選び、このポケモンにつける。" },
		},
		{
			name: { ja: "けんおうのまい" },
			damage: 150,
			cost: ["Metal", "Metal", "Colorless"],
			effect: { ja: "次の相手の番、このワザを受けたポケモンが使うワザのダメージは「-150」される。" },
		},
		{
			name: { ja: "こうてつスラッシュ" },
			damage: 200,
			cost: ["Metal", "Metal", "Colorless"],
		},
		{
			name: { ja: "マスターブレード" },
			damage: 340,
			cost: ["Metal", "Metal", "Metal", "Colorless"],
			effect: { ja: "このポケモンについているエネルギーを3個選び、トラッシュする。" },
		},
	],

	weaknesses: [{ type: "Fire", value: "×2" }],
	resistances: [{ type: "Grass", value: "-30" }],

	retreat: 2,

	variants: [
		{
			type: "holo",
			thirdParty: {
				cardmarket: 574458,
				tcgplayer: 594227,
			},
		},
	],
	regulationMark: "E",
	rarity: "None",
	dexId: [888],
}

export default card
